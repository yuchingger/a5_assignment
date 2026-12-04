import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent } from '@ionic/angular';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';

@Component({
  selector: 'app-journal',
  templateUrl: './journal.page.html',
  styleUrls: ['./journal.page.scss'],
  imports: [IonContent, PageHeaderComponent, CommonModule, FormsModule],
})
export class JournalPage implements OnInit {
  constructor() {}

  ngOnInit() {}
}