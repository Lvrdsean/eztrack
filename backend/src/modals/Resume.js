export class Resume {
  constructor(id, date, resumeName, resumeLink) {
    this.id = id;
    this.date = date;
    this.resumeName = resumeName;
    this.resumeLink = resumeLink;
  }

  getResumeName() {
    return this.resumeName;
  }

  showResume() {
    console.log(`Resume: ${this.resumeName} (${this.resumeLink})`);
  }
}
