class AlbumsController < ApplicationController
  before_action :set_album, only: %i[ show edit update destroy ]

  # GET /albums or /albums.json
  def index
    @albums = Album.all
  end

  # GET /albums/1 or /albums/1.json
  def show
    # Show all photos to authenticated users, only published to public
    # photos_scope = user_signed_in? ? @album.photos : @album.photos.published
    photos_scope = @album.photos
    @pagy, @photos = pagy(photos_scope.order(:position), items: 20)

    # Paginate subalbums (always paginate even if empty for consistent behavior)
    @subalbums_pagy, @subalbums = pagy(@album.children.ordered, items: 20, page_param: :subalbums_page)

    respond_to do |format|
      format.html
      format.turbo_stream
    end
  end

  # GET /albums/new
  def new
    @album = Album.new
  end

  # GET /albums/1/edit
  def edit
  end

  # POST /albums or /albums.json
  def create
    @album = Album.new(album_params)

    respond_to do |format|
      if @album.save
        format.html { redirect_to @album, notice: "Album was successfully created." }
        format.json { render :show, status: :created, location: @album }
      else
        format.html { render :new, status: :unprocessable_entity }
        format.json { render json: @album.errors, status: :unprocessable_entity }
      end
    end
  end

  # PATCH/PUT /albums/1 or /albums/1.json
  def update
    respond_to do |format|
      if @album.update(album_params)
        format.html { redirect_to @album, notice: "Album was successfully updated.", status: :see_other }
        format.json { render :show, status: :ok, location: @album }
      else
        format.html { render :edit, status: :unprocessable_entity }
        format.json { render json: @album.errors, status: :unprocessable_entity }
      end
    end
  end

  # DELETE /albums/1 or /albums/1.json
  def destroy
    @album.destroy!

    respond_to do |format|
      format.html { redirect_to albums_path, notice: "Album was successfully destroyed.", status: :see_other }
      format.json { head :no_content }
    end
  end

  private
    # Use callbacks to share common setup or constraints between actions.
    def set_album
      @album = Album.find(params.expect(:id))
    end

    # Only allow a list of trusted parameters through.
    def album_params
      params.expect(album: [ :ancestry, :ancestry_depth, :cover_photo_id, :created_at, :external_id, :header_format, :header_html, :hidden_to_public, :position, :slug, :tenant_id, :title, :updated_at, :view_type ])
    end
end
