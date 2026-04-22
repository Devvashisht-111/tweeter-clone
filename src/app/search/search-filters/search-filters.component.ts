import { Component, Output, EventEmitter } from '@angular/core';

@Component({

  selector: 'app-search-filters',

  templateUrl: './search-filters.component.html',

  styleUrls: ['./search-filters.component.css']

})

export class SearchFiltersComponent {

  @Output() filterChange = new EventEmitter<string>();

  activeFilter = 'all';

  filters = [

    { label: 'All', value: 'all' },

    { label: 'People', value: 'people' },

    { label: 'Tweets', value: 'tweets' },

    { label: 'Latest', value: 'latest' }

  ];

  setFilter(value: string): void {

    this.activeFilter = value;

    this.filterChange.emit(value);

  }

}
