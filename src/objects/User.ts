import type { UserRole } from "./enums/UserRoles";

export class User {
  username: string;
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  roles: UserRole[];
  authorities: string[];
  rootFolderIds: string[];

  constructor(
    username: string,
    userId: string,
    firstName: string,
    lastName: string,
    email: string,
    roles: UserRole[],
    authorities: string[],
    rootFolderIds: string[],
  ) {
    this.username = username;
    this.userId = userId;
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.roles = roles;
    this.authorities = authorities;
    this.rootFolderIds = rootFolderIds;
  }
}

export class UserDTO {
  username: string;
  firstname: string;
  lastname: string;
  email: string;
  password: string | null;

  constructor(
    username: string,
    firstname: string,
    lastname: string,
    email: string,
    password: string | null,
  ) {
    this.username = username;
    this.firstname = firstname;
    this.lastname = lastname;
    this.email = email;
    this.password = password;
  }

  checkPropertiesValidity(): string {
    const usernameRegex = /^[a-zA-Z0-9]{5,20}$/;
    const nameRegex = /^[a-zA-Z]{1,100}$/;
    const emailRegex =
      /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$€¥!%*?&])[A-Za-z\d@$€¥!%*?&]{8,64}$/;
    let message: string = "";
    if (!this.username.match(usernameRegex)) {
      message +=
        "Usernames mus have a minimum of 5 and a maximum of 20 characters and only contain letter and/or numbers. \n";
    }
    if (!this.email.match(emailRegex)) {
      message += "Email must follow the syntax: 'email@server.com'. \n";
    }
    if (!this.firstname.match(nameRegex)) {
      message +=
        "The first name has forbidden characters. Only letters are allowed.\n";
    }
    if (!this.lastname.match(nameRegex)) {
      message +=
        "The last name has forbidden characters. Only letters are allowed.\n";
    }
    if (!this.password || !this.password.match(passwordRegex)) {
      message +=
        "Password must be 8-64 characters and include at least one lowercase letter, one uppercase letter, one digit, and one special character (@$€¥!%*?&).";
    }

    return message === "" ? "ok" : message;
  }
}
