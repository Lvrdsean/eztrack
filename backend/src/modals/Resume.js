export class Resume {
  constructor(id, date, resumeName, resumeLink) {
    this.id = id;
    this.date = date ?? "Unavailable";
    this.resumeName = resumeName ?? "Unavailable";
    this.resumeLink = resumeLink; //required
  }

  getResumeName() {
    return this.resumeName;
  }

  showResume() {
    console.log(`Resume: ${this.resumeName} (${this.resumeLink})`);
  }
}
