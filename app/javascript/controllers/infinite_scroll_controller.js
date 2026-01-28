import { Controller } from "@hotwired/stimulus"

// Infinite scroll controller for loading more photos as user scrolls
export default class extends Controller {
  static targets = ["loading"]
  static values = { 
    nextPage: Number,
    pageParam: { type: String, default: "page" },
    url: String
  }

  connect() {
    // Store the current URL if not already set
    if (!this.hasUrlValue) {
      this.urlValue = window.location.href
    }
    
    this.observer = new IntersectionObserver(
      (entries) => this.handleIntersection(entries),
      { rootMargin: "400px" } // Start loading 400px before reaching the bottom
    )

    // Observe the loading indicator
    if (this.hasLoadingTarget) {
      this.observer.observe(this.loadingTarget)
    }
  }

  disconnect() {
    if (this.observer) {
      this.observer.disconnect()
    }
  }

  handleIntersection(entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting && this.hasNextPageValue && this.nextPageValue) {
        this.loadMore()
      }
    })
  }

  async loadMore() {
    if (this.loading || !this.nextPageValue) return
    
    this.loading = true
    // Show spinner children
    if (this.hasLoadingTarget) {
      Array.from(this.loadingTarget.children).forEach(child => {
        child.style.display = 'block'
      })
    }

    try {
      const url = new URL(this.urlValue || window.location.href)
      url.searchParams.set(this.pageParamValue, this.nextPageValue)

      const response = await fetch(url, {
        headers: {
          "Accept": "text/vnd.turbo-stream.html"
        }
      })

      if (response.ok) {
        const html = await response.text()
        Turbo.renderStreamMessage(html)
        
        // Wait a moment for Turbo to render, then find the next page element in the actual DOM
        await new Promise(resolve => setTimeout(resolve, 100))
        
        // Find all data-next-page elements and get the last one (most recently added)
        const nextPageElements = document.querySelectorAll('[data-next-page]')
        const nextPageElement = nextPageElements[nextPageElements.length - 1]
        
        if (nextPageElement && nextPageElement.dataset.nextPage !== 'null') {
          const nextPage = parseInt(nextPageElement.dataset.nextPage)
          this.nextPageValue = nextPage || null
          // Remove the element after reading it
          nextPageElement.remove()
        } else {
          // No more pages
          this.nextPageValue = null
        }
      }
    } catch (error) {
      console.error("Error loading more items:", error)
    } finally {
      this.loading = false
      
      // Hide spinner children if there are no more pages
      if (!this.nextPageValue && this.hasLoadingTarget) {
        Array.from(this.loadingTarget.children).forEach(child => {
          child.style.display = 'none'
        })
      }
    }
  }
}
