import { JobType } from "./enums/JobType.js";
import { WorkModel } from "./enums/WorkModel.js";
import { Status } from "./enums/Status.js";

export class ApplicationDetail {
  constructor(
    id,
    jobTitle,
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
    this.id = id;
    this.jobTitle = jobTitle;
    this.companyName = companyName;
    this.location = location;
    this.salary = salary;
    this.qualifications = qualifications;
    this.responsibilities = responsibilities;
    this.jobType = jobType;
    this.workModel = workModel;
    this.benefits = benefits;
    this.trackerStatus = trackerStatus;
    this.highlightArea = highlightArea;
    this.jobLink = jobLink;
    this.archived = archived;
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
