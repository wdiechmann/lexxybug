require "application_system_test_case"

class AlbumsTest < ApplicationSystemTestCase
  setup do
    @album = albums(:one)
  end

  test "visiting the index" do
    visit albums_url
    assert_selector "h1", text: "Albums"
  end

  test "should create album" do
    visit albums_url
    click_on "New album"

    fill_in "Ancestry", with: @album.ancestry
    fill_in "Ancestry depth", with: @album.ancestry_depth
    fill_in "Cover photo", with: @album.cover_photo_id
    fill_in "Created at", with: @album.created_at
    fill_in "External", with: @album.external_id
    fill_in "Header format", with: @album.header_format
    fill_in "Header html", with: @album.header_html
    check "Hidden to public" if @album.hidden_to_public
    fill_in "Position", with: @album.position
    fill_in "Slug", with: @album.slug
    fill_in "Tenant", with: @album.tenant_id
    fill_in "Title", with: @album.title
    fill_in "Updated at", with: @album.updated_at
    fill_in "View type", with: @album.view_type
    click_on "Create Album"

    assert_text "Album was successfully created"
    click_on "Back"
  end

  test "should update Album" do
    visit album_url(@album)
    click_on "Edit this album", match: :first

    fill_in "Ancestry", with: @album.ancestry
    fill_in "Ancestry depth", with: @album.ancestry_depth
    fill_in "Cover photo", with: @album.cover_photo_id
    fill_in "Created at", with: @album.created_at.to_s
    fill_in "External", with: @album.external_id
    fill_in "Header format", with: @album.header_format
    fill_in "Header html", with: @album.header_html
    check "Hidden to public" if @album.hidden_to_public
    fill_in "Position", with: @album.position
    fill_in "Slug", with: @album.slug
    fill_in "Tenant", with: @album.tenant_id
    fill_in "Title", with: @album.title
    fill_in "Updated at", with: @album.updated_at.to_s
    fill_in "View type", with: @album.view_type
    click_on "Update Album"

    assert_text "Album was successfully updated"
    click_on "Back"
  end

  test "should destroy Album" do
    visit album_url(@album)
    accept_confirm { click_on "Destroy this album", match: :first }

    assert_text "Album was successfully destroyed"
  end
end
