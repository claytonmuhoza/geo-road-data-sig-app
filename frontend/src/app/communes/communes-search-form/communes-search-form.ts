import {Component, effect, output, Output, signal} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {MatButton} from "@angular/material/button";

@Component({
  selector: 'app-communes-search-form',
    imports: [
        FormsModule,
        MatButton,
        ReactiveFormsModule
    ],
  templateUrl: './communes-search-form.html',
  styleUrl: './communes-search-form.css'
})
export class CommunesSearchForm {
    query = signal<string>("");
    queryChange = output<string>();
    search = output<void>();
    constructor() {
      effect(()=>{
        this.query()
        this.queryChange.emit(this.query());
      })
    }

    onSearch() {
      this.search.emit();
    }
}
