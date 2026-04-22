import { Component, OnInit } from '@angular/core';

import { FormControl } from '@angular/forms';

import { Router } from '@angular/router';

import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({

  selector: 'app-search-bar',

  templateUrl: './search-bar.component.html',

  styleUrls: ['./search-bar.component.css']

})

export class SearchBarComponent implements OnInit {

  searchControl = new FormControl('');

  activeTab: 'users' | 'tweets' = 'users';

  constructor(private readonly router: Router) { }

  ngOnInit(): void {

    this.searchControl.valueChanges.pipe(

      debounceTime(400),

      distinctUntilChanged()

    ).subscribe(value => {

      if (value && value.trim().length > 0) {

        this.router.navigate([`/search/${this.activeTab}`], {

          queryParams: { q: value.trim() }

        });

      }

    });

  }

  setTab(tab: 'users' | 'tweets'): void {

    this.activeTab = tab;

    const query = this.searchControl.value;

    if (query && query.trim().length > 0) {

      this.router.navigate([`/search/${tab}`], {

        queryParams: { q: query.trim() }

      });

    }

  }

}


