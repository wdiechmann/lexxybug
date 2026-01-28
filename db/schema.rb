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

ActiveRecord::Schema[8.0].define(version: 2026_01_28_114807) do
  create_table "albums", force: :cascade do |t|
    t.string "ancestry"
    t.integer "ancestry_depth"
    t.integer "cover_photo_id"
    t.integer "external_id"
    t.string "header_format"
    t.text "header_html"
    t.boolean "hidden_to_public"
    t.integer "position"
    t.string "slug"
    t.integer "tenant_id"
    t.string "title"
    t.string "view_type"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
  end
end
