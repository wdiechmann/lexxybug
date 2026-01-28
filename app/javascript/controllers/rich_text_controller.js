import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  connect() {
    // Force Trix editors to initialize
    this.element.querySelectorAll('lexxy-editor').forEach(editor => {
      // Trigger a focus and blur to ensure editor is initialized
      if (!editor.editor) {
        const event = new Event('lexxy-initialize', { bubbles: true })
        editor.dispatchEvent(event)
      }
    })
  }
}
