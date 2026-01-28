require "test_helper"

class PhotosControllerTest < ActionDispatch::IntegrationTest
  setup do
    @photo = photos(:one)
  end

  test "should get index" do
    get photos_url
    assert_response :success
  end

  test "should get new" do
    get new_photo_url
    assert_response :success
  end

  test "should create photo" do
    assert_difference("Photo.count") do
      post photos_url, params: { photo: { album_id: @photo.album_id, by_line: @photo.by_line, copyright_reference: @photo.copyright_reference, date_description: @photo.date_description, external_id: @photo.external_id, photographer_id: @photo.photographer_id, position: @photo.position, published_at: @photo.published_at, published_by_id: @photo.published_by_id, source_filename: @photo.source_filename, title: @photo.title } }
    end

    assert_redirected_to photo_url(Photo.last)
  end

  test "should show photo" do
    get photo_url(@photo)
    assert_response :success
  end

  test "should get edit" do
    get edit_photo_url(@photo)
    assert_response :success
  end

  test "should update photo" do
    patch photo_url(@photo), params: { photo: { album_id: @photo.album_id, by_line: @photo.by_line, copyright_reference: @photo.copyright_reference, date_description: @photo.date_description, external_id: @photo.external_id, photographer_id: @photo.photographer_id, position: @photo.position, published_at: @photo.published_at, published_by_id: @photo.published_by_id, source_filename: @photo.source_filename, title: @photo.title } }
    assert_redirected_to photo_url(@photo)
  end

  test "should destroy photo" do
    assert_difference("Photo.count", -1) do
      delete photo_url(@photo)
    end

    assert_redirected_to photos_url
  end
end
