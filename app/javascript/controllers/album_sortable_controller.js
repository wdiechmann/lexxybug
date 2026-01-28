import { Controller } from "@hotwired/stimulus"
import Sortable from "sortablejs"

export default class extends Controller {
  static values = {
    tenantSlug: String,
    customDomain: Boolean,
    parentId: String
  }

  connect() {
    console.log("🎯 Album sortable connected")
    this.initializeSortable()
  }

  disconnect() {
    if (this.sortables) {
      this.sortables.forEach(sortable => sortable.destroy())
    }
  }

  initializeSortable() {
    const containers = this.element.querySelectorAll('[data-sortable-container]')
    
    console.log(`🎯 Found ${containers.length} sortable containers`)
    containers.forEach(c => {
      console.log(`  Container with parent_id: ${c.dataset.parentId || '(root)'}`)
    })
    
    this.sortables = []
    
    containers.forEach(container => {
      const sortable = Sortable.create(container, {
        group: 'albums',
        animation: 150,
        handle: '.album-drag-handle, .drag-handle',
        ghostClass: 'sortable-ghost',
        chosenClass: 'sortable-chosen',
        dragClass: 'sortable-drag',
        fallbackOnBody: true,
        swapThreshold: 0.65,
        
        onStart: (evt) => {
          document.body.classList.add('is-dragging-album')
          const draggedId = evt.item.dataset.albumId
          
          // Store the dragged album ID for drop handling
          this.draggedAlbumId = draggedId
          
          // Show all album dropzones except the dragged one and its descendants
          document.querySelectorAll('[data-album-dropzone]').forEach(dz => {
            const dropzoneId = dz.dataset.albumId
            if (dropzoneId !== draggedId && !this.isDescendant(draggedId, dropzoneId)) {
              dz.classList.add('dropzone-active')
              // Add manual drop event listeners
              this.setupDropzone(dz)
            }
          })
        },
        
        onMove: (evt) => {
          const draggedId = evt.dragged.dataset.albumId
          
          // Check what we're hovering over
          const dropzoneUnder = document.elementFromPoint(evt.originalEvent.clientX, evt.originalEvent.clientY)
          const albumDropzone = dropzoneUnder?.closest('[data-album-dropzone]')
          
          // Clear all hover states
          document.querySelectorAll('[data-album-dropzone]').forEach(dz => {
            dz.classList.remove('hover-target')
          })
          
          // If hovering over a dropzone, highlight it and store it
          if (albumDropzone) {
            const dropzoneAlbumId = albumDropzone.dataset.albumId
            
            // Check if we're trying to drag into a descendant or self
            if (dropzoneAlbumId === draggedId || this.isDescendant(draggedId, dropzoneAlbumId)) {
              console.warn("❌ Cannot drag album into its own descendant or itself")
              return false
            }
            
            console.log("🎯 Hovering over dropzone:", dropzoneAlbumId)
            albumDropzone.classList.add('hover-target')
            this.currentDropzoneId = dropzoneAlbumId
          } else {
            this.currentDropzoneId = null
          }
          
          return true
        },
        
        onEnd: (evt) => {
          document.body.classList.remove('is-dragging-album')
          
          const albumId = evt.item.dataset.albumId
          
          // Check if we dropped on a specific album dropzone at the drop point
          const dropPoint = { x: evt.originalEvent?.clientX, y: evt.originalEvent?.clientY }
          let targetDropzoneId = this.currentDropzoneId || this.droppedOnAlbumId
          
          // Double-check by looking at what's under the drop point
          if (dropPoint.x && dropPoint.y) {
            const elementAtDrop = document.elementFromPoint(dropPoint.x, dropPoint.y)
            const dropzoneAtDrop = elementAtDrop?.closest('[data-album-dropzone]')
            if (dropzoneAtDrop) {
              targetDropzoneId = dropzoneAtDrop.dataset.albumId
              console.log("🎯 Confirmed dropzone at drop point:", targetDropzoneId)
            }
          }
          
          console.log("📍 Drop state:", {
            albumId,
            currentDropzoneId: this.currentDropzoneId,
            droppedOnAlbumId: this.droppedOnAlbumId,
            targetDropzoneId,
            containerParentId: evt.to.dataset.parentId
          })
          
          console.log("🔍 Condition check:", {
            hasTargetDropzone: !!targetDropzoneId,
            isDifferentFromDragged: targetDropzoneId !== albumId,
            willEnterIf: !!(targetDropzoneId && targetDropzoneId !== albumId)
          })

          if (targetDropzoneId && targetDropzoneId !== albumId) {
            console.log("✅ Dropped on album dropzone:", { albumId, targetParentId: targetDropzoneId })
            
            // Clean up
            this.cleanupDropzones()
            this.droppedOnAlbumId = null
            this.draggedAlbumId = null
            this.currentDropzoneId = null
            
            // Make the dragged album a child of the target
            this.updatePosition(albumId, targetDropzoneId, null)
            return
          }
          
          // Otherwise, handle normal reordering within the container
          this.cleanupDropzones()
          this.draggedAlbumId = null
          this.currentDropzoneId = null
          
          const newParentId = evt.to.dataset.parentId || null
          const newIndex = evt.newIndex
          
          const siblings = Array.from(evt.to.children).filter(el => el.dataset.albumId)
          const nextSibling = siblings[newIndex + 1]
          const nextSiblingId = nextSibling?.dataset.albumId || null
          
          console.log("📍 Dropped in container (reorder):", { albumId, newParentId, nextSiblingId, newIndex })
          
          this.updatePosition(albumId, newParentId, nextSiblingId)
        }
      })
      this.sortables.push(sortable)
    })
  }

  async updatePosition(albumId, parentId, nextSiblingId) {
    const url = this.buildUpdateUrl(albumId)
    const csrfToken = document.querySelector('[name="csrf-token"]')?.content
    
    const payload = {
      album: {
        parent_id: parentId,
        next_sibling_id: nextSiblingId
      },
      parent_id: this.parentIdValue || null
    }
    
    console.log("📤 Sending update:", payload)
    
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
        console.log("✅ Position updated successfully, applying Turbo Stream...")
        
        if (this.sortables) {
          this.sortables.forEach(sortable => sortable.destroy())
          this.sortables = []
        }
        
        await Turbo.renderStreamMessage(html)
        
        setTimeout(() => {
          console.log("🔄 Reinitializing sortables after Turbo Stream update")
          this.initializeSortable()
        }, 50)
      } else {
        console.error("❌ Failed to update position:", response.statusText)
        window.location.reload()
      }
    } catch (error) {
      console.error("❌ Error updating position:", error)
      window.location.reload()
    }
  }

  buildUpdateUrl(albumId) {
    if (this.customDomainValue) {
      return `/albums/${albumId}`
    } else {
      return `/${this.tenantSlugValue}/albums/${albumId}`
    }
  }

  setupDropzone(dropzone) {
    // Prevent default to allow drop
    dropzone.addEventListener('dragover', this.handleDragOver.bind(this))
    dropzone.addEventListener('dragenter', this.handleDragEnter.bind(this))
    dropzone.addEventListener('dragleave', this.handleDragLeave.bind(this))
    dropzone.addEventListener('drop', this.handleDrop.bind(this))
    
    // Store reference for cleanup
    if (!this.activeDropzones) {
      this.activeDropzones = []
    }
    this.activeDropzones.push(dropzone)
  }
  
  handleDragOver(evt) {
    evt.preventDefault()
    evt.stopPropagation()
    return false
  }
  
  handleDragEnter(evt) {
    evt.preventDefault()
    evt.stopPropagation()
    console.log("🎯 Drag enter album dropzone:", evt.currentTarget.dataset.albumId)
    evt.currentTarget.classList.add('hover-target')
    return false
  }
  
  handleDragLeave(evt) {
    evt.preventDefault()
    evt.stopPropagation()
    // Only remove if we're actually leaving this element
    if (!evt.currentTarget.contains(evt.relatedTarget)) {
      console.log("👋 Drag leave album dropzone:", evt.currentTarget.dataset.albumId)
      evt.currentTarget.classList.remove('hover-target')
    }
    return false
  }
  
  handleDrop(evt) {
    evt.preventDefault()
    evt.stopPropagation()
    
    const targetAlbumId = evt.currentTarget.dataset.albumId
    console.log("💧 Drop detected on album dropzone:", targetAlbumId)
    
    // Store the target for onEnd handler
    this.droppedOnAlbumId = targetAlbumId
    
    return false
  }
  
  cleanupDropzones() {
    // Remove all event listeners and classes
    if (this.activeDropzones) {
      this.activeDropzones.forEach(dz => {
        dz.removeEventListener('dragover', this.handleDragOver)
        dz.removeEventListener('dragenter', this.handleDragEnter)
        dz.removeEventListener('dragleave', this.handleDragLeave)
        dz.removeEventListener('drop', this.handleDrop)
        dz.classList.remove('dropzone-active', 'hover-target')
      })
      this.activeDropzones = []
    }
  }

  isDescendant(albumId, potentialParentId) {
    if (!potentialParentId || albumId === potentialParentId) {
      return false
    }
    
    const albumElement = document.querySelector(`[data-album-id="${albumId}"]`)
    const potentialParentElement = document.querySelector(`[data-album-id="${potentialParentId}"]`)
    
    if (!albumElement || !potentialParentElement) {
      return false
    }
    
    return albumElement.contains(potentialParentElement)
  }
}
