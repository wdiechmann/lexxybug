class CreatePhotos < ActiveRecord::Migration[8.2]
  def change
    create_table :photos do |t|
      t.references :album, null: false, foreign_key: true
      t.string :by_line
      t.string :copyright_reference
      t.string :date_description
      t.integer :external_id
      t.integer :photographer_id
      t.integer :position
      t.datetime :published_at
      t.integer :published_by_id
      t.string :source_filename
      t.string :title

      t.timestamps
    end
  end
end
