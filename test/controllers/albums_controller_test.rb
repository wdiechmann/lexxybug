require "test_helper"

class AlbumsControllerTest < ActionDispatch::IntegrationTest
  setup do
    @album = albums(:one)
  end

  test "should get index" do
    get albums_url
    assert_response :success
  end

  test "should get new" do
    get new_album_url
    assert_response :success
  end

  test "should create album" do
    assert_difference("Album.count") do
      post albums_url, params: { album: { ancestry: @album.ancestry, ancestry_depth: @album.ancestry_depth, cover_photo_id: @album.cover_photo_id, created_at: @album.created_at, external_id: @album.external_id, header_format: @album.header_format, header_html: @album.header_html, hidden_to_public: @album.hidden_to_public, position: @album.position, slug: @album.slug, tenant_id: @album.tenant_id, title: @album.title, updated_at: @album.updated_at, view_type: @album.view_type } }
    end

    assert_redirected_to album_url(Album.last)
  end

  test "should show album" do
    get album_url(@album)
    assert_response :success
  end

  test "should get edit" do
    get edit_album_url(@album)
    assert_response :success
  end

  test "should update album" do
    patch album_url(@album), params: { album: { ancestry: @album.ancestry, ancestry_depth: @album.ancestry_depth, cover_photo_id: @album.cover_photo_id, created_at: @album.created_at, external_id: @album.external_id, header_format: @album.header_format, header_html: @album.header_html, hidden_to_public: @album.hidden_to_public, position: @album.position, slug: @album.slug, tenant_id: @album.tenant_id, title: @album.title, updated_at: @album.updated_at, view_type: @album.view_type } }
    assert_redirected_to album_url(@album)
  end

  test "should destroy album" do
    assert_difference("Album.count", -1) do
      delete album_url(@album)
    end

    assert_redirected_to albums_url
  end
end
