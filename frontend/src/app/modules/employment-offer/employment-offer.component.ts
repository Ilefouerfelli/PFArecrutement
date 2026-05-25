import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmploymentOfferService } from '../../core/services/employment-offer.service';
import { RecruitmentService } from '../../core/services/recruitment.service';
import { EmploymentOffer } from '../../core/models/offer.model';
import { Application } from '../../core/models/recruitment.model';
import { RoleService } from '../../core/services/role.service';

@Component({
  selector: 'app-employment-offer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employment-offer.component.html'
})
export class EmploymentOfferComponent implements OnInit {
  offers: EmploymentOffer[] = [];
  applications: Application[] = [];
  loading = true;
  showForm = false;
  form = { applicationId: 0, salary: 45000, startDate: '' };

  constructor(
    private offerService: EmploymentOfferService,
    private recruitmentService: RecruitmentService,
    public roleService: RoleService
  ) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.offerService.getAll().subscribe({
      next: (o) => {
        this.offers = o;
        this.loading = false;
      },
      error: () => (this.loading = false)
    });
    this.recruitmentService.getApplications({ archived: false }).subscribe({
      next: (a) => (this.applications = a)
    });
  }

  openForm() {
    this.form.applicationId = this.applications[0]?.id ?? 0;
    this.showForm = true;
  }

  generate() {
    this.offerService.generate(this.form.applicationId, this.form.salary, this.form.startDate).subscribe({
      next: () => {
        this.showForm = false;
        this.load();
      }
    });
  }

  send(id: number) {
    this.offerService.send(id).subscribe({ next: () => this.load() });
  }

  respond(id: number, accepted: boolean) {
    this.offerService.respond(id, accepted).subscribe({ next: () => this.load() });
  }
}
