json.extract! photo, :id, :album_id, :by_line, :copyright_reference, :date_description, :external_id, :photographer_id, :position, :published_at, :published_by_id, :source_filename, :title, :created_at, :updated_at
json.url photo_url(photo, format: :json)
