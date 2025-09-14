import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-text-box',
  imports: [FormsModule,CommonModule],
  templateUrl: './text-box.component.html',
  styleUrl: './text-box.component.css',
  standalone : true,
})
export class TextBoxComponent {
  text: string = '';
  showMenu = false;
  menuX = 0;
  menuY = 0;
  selectionStart = 0;
  selectionEnd = 0;

  captureSelection() {
    const textarea = document.getElementById('editor') as HTMLTextAreaElement;//grabing text area here from html
    this.selectionStart = textarea.selectionStart;
    this.selectionEnd = textarea.selectionEnd;

    if (this.selectionStart !== this.selectionEnd) {
      // Show custom menu near selection
      const rect = textarea.getBoundingClientRect();
      this.menuX = rect.left + 100; // you can refine placement
      this.menuY = rect.top + 20;
      this.showMenu = true;
    } else {
      this.showMenu = false;
    }
  }

  transformSelection(type: 'upper' | 'lower' | 'title') {
    let selectedText = this.text.substring(this.selectionStart, this.selectionEnd);

    switch (type) {
      case 'upper':
        selectedText = selectedText.toUpperCase();
        break;
      case 'lower':
        selectedText = selectedText.toLowerCase();
        break;
      case 'title':
        selectedText = selectedText.replace(/\w\S*/g, 
          (txt) => txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase()
        );
        break;
    }

    this.text =
      this.text.substring(0, this.selectionStart) +
      selectedText +
      this.text.substring(this.selectionEnd);

    this.showMenu = false;
  }

}
