import { LabelTag } from "./enums/LabelTag.js";

export class Dashboard {
  constructor(profile) {
    this.profile = profile;
    this.applicationList = [];
    this.personalizeTags = Object.values(LabelTag);
  }

  addApplication(app) {
    this.applicationList.push(app);
  }

  setPersonalizedTags(tags) {
    this.personalizeTags = tags;
  }
}
