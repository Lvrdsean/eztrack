import { JobType } from "./enums/JobType.js";
import { WorkModel } from "./enums/WorkModel.js";
import { Status } from "./enums/Status.js";

export class ApplicationDetail {
  constructor(
    id,
    jobTitle,
    dateAdded,
    companyName,
    location,
    salary,
    qualifications,
    responsibilities,
    jobType = JobType.FULL_TIME,
    workModel = WorkModel.HYBRID,
    benefits = "",
    trackerStatus = Status.CONSIDERING,
    highlightArea = [],
    jobLink = "",
    archived = false
  ) {
    this.id = id ?? null;
    this.jobTitle = jobTitle ?? "Unavailable";
    this.dateAdded = dateAdded ?? new Date();
    this.companyName = companyName ?? "Unavailable";
    this.location = location ?? "Unavailable";
    this.salary = salary ?? "Unavailable";
    this.qualifications = qualifications ?? "Unavailable";
    this.responsibilities = responsibilities ?? "Unavailable";
    this.jobType = jobType ?? "Full-Time";
    this.workModel = workModel ?? "Hybrid";
    this.benefits = benefits ?? "Unavailable";
    this.trackerStatus = trackerStatus ?? "Considering";
    this.highlightArea = highlightArea ?? [];
    this.jobLink = jobLink; //required
    this.archived = archived ?? false;
  }

  webscrapeDetails() {
    console.log("Scraping job details...");
  }

  updateTrackerStatus(newStatus) {
    this.trackerStatus = newStatus;
  }

  addHighlightArea(area) {
    this.highlightArea.push(area);
  }
}
