class Album < ApplicationRecord
  has_ancestry cache_depth: true, ancestry_format: :materialized_path

  has_many :photos, dependent: :destroy
  has_many :comments, as: :commentable, dependent: :destroy
  belongs_to :cover_photo, class_name: "Photo", optional: true

  # has_rich_text :description
  # has_rich_text :header_content

  validates :title, presence: true
  validates :slug, presence: true,
                   uniqueness: { scope: :tenant_id, case_sensitive: false },
                   format: { with: /\A[a-z0-9]+(?:-[a-z0-9]+)*\z/, message: "must be lowercase alphanumeric with hyphens" }
  validates :view_type, inclusion: { in: %w[thumbnails gallery header cover] }
  validates :position, presence: true, numericality: { only_integer: true, greater_than_or_equal_to: 0 }
  validate :cover_photo_belongs_to_album, if: -> { cover_photo_id.present? }

  before_validation :generate_slug, if: -> { slug.blank? && title.present? }
  before_validation :clear_cover_photo_if_not_cover_view, if: -> { view_type_changed? && view_type != "cover" }
  before_create :set_default_position

  # Broadcast navigation updates after changes
  after_commit :broadcast_navigation_update, on: [ :create, :update, :destroy ]

  scope :ordered, -> { order(:position, :id) }
  scope :visible_to_public, -> { where(hidden_to_public: false) }

  # Generate slug from title if not provided
  def generate_slug
    base_slug = title.parameterize
    candidate_slug = base_slug
    counter = 1

    while tenant.albums.where(slug: candidate_slug).where.not(id: id).exists?
      candidate_slug = "#{base_slug}-#{counter}"
      counter += 1
    end

    self.slug = candidate_slug
  end


  # Display helpers for Danish localization
  def photo_count_text(published_only: false)
    count = published_only ? photos.published.count : photos.count
    "#{count} #{count == 1 ? 'billede' : 'billeder'}"
  end

  # stubs
  def versions
    []
  end
end
