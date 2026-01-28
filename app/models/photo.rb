class Photo < ApplicationRecord
  belongs_to :album

  has_one_attached :picture
  has_rich_text :description
  has_rich_text :equipment_used
end
