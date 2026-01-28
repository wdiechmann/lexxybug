# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.2].define(version: 2026_01_28_123108) do
  create_table "albums", force: :cascade do |t|
    t.string "ancestry"
    t.integer "ancestry_depth"
    t.integer "cover_photo_id"
    t.datetime "created_at", null: false
    t.integer "external_id"
    t.string "header_format"
    t.text "header_html"
    t.boolean "hidden_to_public"
    t.integer "position"
    t.string "slug"
    t.integer "tenant_id"
    t.string "title"
    t.datetime "updated_at", null: false
    t.string "view_type"
  end

  create_table "photos", force: :cascade do |t|
    t.integer "album_id", null: false
    t.string "by_line"
    t.string "copyright_reference"
    t.datetime "created_at", null: false
    t.string "date_description"
    t.integer "external_id"
    t.integer "photographer_id"
    t.integer "position"
    t.datetime "published_at"
    t.integer "published_by_id"
    t.string "source_filename"
    t.string "title"
    t.datetime "updated_at", null: false
    t.index ["album_id"], name: "index_photos_on_album_id"
  end

  add_foreign_key "photos", "albums"
end
