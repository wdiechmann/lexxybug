module AlbumsHelper
  # stubs
  def using_custom_domain?
    true
  end

  def user_signed_in?
    true
  end

  def current_user_can_upload_photos?
    true
  end
  def current_user_has_upload_quota?
    true
  end
  def current_user_upload_quota_remaining
    100
  end
  def current_user_daily_upload_quota
    500
  end
  def current_user_can_upload_photo?
    true
  end
  def current_user_can_manage_content?
    true
  end
  def current_user_can_manage_albums?
    true
  end
  def current_user_owns_tenant?(tenant)
    true
  end
  def current_user_can_manage_albums?
    true
  end
  def current_user_can_moderate_comments?
    false
  end
end
