class PhotosController < ApplicationController
  before_action :set_album
  before_action :set_photo, only: [ :show, :edit, :update, :destroy, :move ]

  # GET /photos or /photos.json
  def index
    @photos = Photo.all
  end

  # GET /photos/1 or /photos/1.json
  def show
  end

  # GET /photos/new
  def new
    @photo = @album.photos.build
  end

  # GET /photos/1/edit
  def edit
  end

  # POST /photos or /photos.json
  def create
    @photo = Photo.new(photo_params)

    respond_to do |format|
      if @photo.save
        format.html { redirect_to @photo, notice: "Photo was successfully created." }
        format.json { render :show, status: :created, location: @photo }
      else
        format.html { render :new, status: :unprocessable_entity }
        format.json { render json: @photo.errors, status: :unprocessable_entity }
      end
    end
  end

  # PATCH/PUT /photos/1 or /photos/1.json
  def update
    respond_to do |format|
      if @photo.update(photo_params)
        format.html { redirect_to @photo, notice: "Photo was successfully updated.", status: :see_other }
        format.json { render :show, status: :ok, location: @photo }
      else
        format.html { render :edit, status: :unprocessable_entity }
        format.json { render json: @photo.errors, status: :unprocessable_entity }
      end
    end
  end

  # DELETE /photos/1 or /photos/1.json
  def destroy
    @photo.destroy!

    respond_to do |format|
      format.html { redirect_to photos_path, notice: "Photo was successfully destroyed.", status: :see_other }
      format.json { head :no_content }
    end
  end


  def move
    direction = params[:direction]
    if direction == "up"
      @photo.move_higher
    elsif direction == "down"
      @photo.move_lower
    end
    redirect_to album_path_for_tenant(@album)
  end
  private
    # Use callbacks to share common setup or constraints between actions.

    def set_album
      album_id = params[:album_id]
      @album = Album.find(album_id)
    end

    def set_photo
      @photo = @album.photos.find(params[:id])
    end

    # Only allow a list of trusted parameters through.
    def photo_params
      params.expect(photo: [ :album_id, :by_line, :copyright_reference, :date_description, :external_id, :photographer_id, :position, :published_at, :published_by_id, :source_filename, :title ])
    end
end
