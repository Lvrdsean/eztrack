import { Resume } from "./Resume.js";
import { ApplicationDetail } from "./ApplicationDetail.js";
import { Credentials } from "./Credentials.js";

export class User {
  constructor(id, firstName, lastName, email, position, phoneNumber, profilePicture = "") {
    this.id = id;
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.position = position;
    this.phoneNumber = phoneNumber
    this.profilePicture = profilePicture;
    this.resumeList = [];
    this.appList = [];
    this.appArchiveList = [];
    this.credentialList = [];
  }

  addResume(resume) {
    this.resumeList.push(resume);
  }

  addApp(app) {
    this.appList.push(app);
  }

  addArchive(app) {
    this.appArchiveList.push(app);
  }

  addCredentials(credential) {
    this.credentialList.push(credential);
  }
}
