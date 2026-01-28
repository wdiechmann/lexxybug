class CreateAlbums < ActiveRecord::Migration[8.0]
  def change
    create_table :albums do |t|
      t.string :ancestry
      t.integer :ancestry_depth
      t.integer :cover_photo_id
      t.datetime :created_at
      t.integer :external_id
      t.string :header_format
      t.text :header_html
      t.boolean :hidden_to_public
      t.integer :position
      t.string :slug
      t.integer :tenant_id
      t.string :title
      t.datetime :updated_at
      t.string :view_type

      t.timestamps
    end
  end
end
