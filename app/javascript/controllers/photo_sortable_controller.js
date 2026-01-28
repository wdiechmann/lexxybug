import { Controller } from "@hotwired/stimulus"
import Sortable from "sortablejs"

export default class extends Controller {
  static values = {
    tenantSlug: String,
    customDomain: Boolean,
    albumId: String
  }

  connect() {
    console.log("🎯 Photo sortable connected for album:", this.albumIdValue)
    this.initializeSortable()
  }

  disconnect() {
    if (this.sortable) {
      this.sortable.destroy()
    }
  }

  initializeSortable() {
    const container = this.element.querySelector('[data-photos-container]')
    
    if (!container) {
      console.warn("No photos container found")
      return
    }

    this.sortable = Sortable.create(container, {
      group: 'photos',
      animation: 150,
      handle: '.photo-drag-handle',
      ghostClass: 'sortable-ghost',
      chosenClass: 'sortable-chosen',
      dragClass: 'sortable-drag',
      fallbackOnBody: true,
      swapThreshold: 0.65,
      
      onStart: (evt) => {
        document.body.classList.add('is-dragging-photo')
        console.log("📸 Started dragging photo")
        this.initializeAlbumDropzones()
      },
      
      onEnd: (evt) => {
        document.body.classList.remove('is-dragging-photo')
        this.destroyAlbumDropzones()
        
        const photoId = evt.item.dataset.photoId
        const targetAlbumId = evt.to.dataset.albumId
        const newIndex = evt.newIndex
        
        // If dropped on an album dropzone instead of the photos container
        if (targetAlbumId && targetAlbumId !== this.albumIdValue) {
          console.log(`📍 Moving photo ${photoId} to album ${targetAlbumId}`)
          this.movePhotoToAlbum(photoId, targetAlbumId, null)
        } else if (evt.from === evt.to) {
          // Reordering within same album
          const siblings = Array.from(evt.to.children).filter(el => el.dataset.photoId)
          const nextSibling = siblings[newIndex + 1]
          const nextSiblingId = nextSibling?.dataset.photoId || null
          
          console.log(`📍 Reordering photo ${photoId} in same album, next sibling: ${nextSiblingId}`)
          this.reorderPhotoInAlbum(photoId, nextSiblingId)
        } else {
          console.log("📍 Unknown drop scenario - reloading")
          window.location.reload()
        }
      }
    })
  }

  initializeAlbumDropzones() {
    const albumDropzones = document.querySelectorAll('[data-album-dropzone]')
    this.albumSortables = []
    
    albumDropzones.forEach(dropzone => {
      const sortable = Sortable.create(dropzone, {
        group: 'photos',
        animation: 150,
        onAdd: (evt) => {
          // Photo was dropped here
          const photoId = evt.item.dataset.photoId
          const targetAlbumId = dropzone.dataset.albumId
          console.log(`📍 Photo ${photoId} dropped on album ${targetAlbumId}`)
          this.movePhotoToAlbum(photoId, targetAlbumId, null)
        }
      })
      this.albumSortables.push(sortable)
    })
  }

  destroyAlbumDropzones() {
    if (this.albumSortables) {
      this.albumSortables.forEach(sortable => sortable.destroy())
      this.albumSortables = []
    }
  }

  async reorderPhotoInAlbum(photoId, nextSiblingId) {
    const url = this.buildUpdateUrl(photoId)
    const csrfToken = document.querySelector('[name="csrf-token"]')?.content
    
    const payload = {
      photo: {
        next_sibling_id: nextSiblingId
      }
    }
    
    console.log("📤 Sending photo reorder:", payload)
    
    try {
      const response = await fetch(url, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'text/vnd.turbo-stream.html',
          'X-CSRF-Token': csrfToken
        },
        body: JSON.stringify(payload)
      })

      if (response.ok) {
        const html = await response.text()
        console.log("✅ Photo reordered successfully, applying Turbo Stream...")
        
        if (this.sortable) {
          this.sortable.destroy()
        }
        
        await Turbo.renderStreamMessage(html)
        
        setTimeout(() => {
          console.log("🔄 Reinitializing sortable after Turbo Stream update")
          this.initializeSortable()
        }, 50)
      } else {
        console.error("❌ Failed to reorder photo:", response.statusText)
        window.location.reload()
      }
    } catch (error) {
      console.error("❌ Error reordering photo:", error)
      window.location.reload()
    }
  }

  async movePhotoToAlbum(photoId, targetAlbumId, nextSiblingId) {
    const url = this.buildUpdateUrl(photoId)
    const csrfToken = document.querySelector('[name="csrf-token"]')?.content
    
    const payload = {
      photo: {
        target_album_id: targetAlbumId,
        next_sibling_id: nextSiblingId
      }
    }
    
    console.log("📤 Sending photo move:", payload)
    
    try {
      const response = await fetch(url, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'text/vnd.turbo-stream.html',
          'X-CSRF-Token': csrfToken
        },
        body: JSON.stringify(payload)
      })

      if (response.ok) {
        const html = await response.text()
        console.log("✅ Photo moved successfully, applying Turbo Stream...")
        
        if (this.sortable) {
          this.sortable.destroy()
        }
        
        await Turbo.renderStreamMessage(html)
        
        setTimeout(() => {
          console.log("🔄 Reinitializing sortable after Turbo Stream update")
          this.initializeSortable()
        }, 50)
      } else {
        console.error("❌ Failed to move photo:", response.statusText)
        window.location.reload()
      }
    } catch (error) {
      console.error("❌ Error moving photo:", error)
      window.location.reload()
    }
  }

  buildUpdateUrl(photoId) {
    if (this.customDomainValue) {
      return `/albums/${this.albumIdValue}/photos/${photoId}`
    } else {
      return `/${this.tenantSlugValue}/albums/${this.albumIdValue}/photos/${photoId}`
    }
  }
}
