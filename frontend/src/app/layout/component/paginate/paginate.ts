import {Component, input, output} from '@angular/core';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-paginate',
  imports: [
    MatButton
  ],
  templateUrl: './paginate.html',
  styleUrl: './paginate.css'
})
export class Paginate {
  page = input.required<number>()
  first = input.required<boolean>()
  last = input.required<boolean>()
  updatePage = output<number>()


  nextPage() { if (!this.last()) this.updatePage.emit( this.page() + 1); }
  prevPage() { if (!this.first() && this.page() > 0) this.updatePage.emit(this.page() - 1); }

}
