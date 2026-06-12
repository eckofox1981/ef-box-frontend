export class EFBoxFile {
  fileId: string;
  fileName: string;
  parentFodlerId: string;

  constructor(fileId: string, fileName: string, parentFolderId: string) {
    this.fileId = fileId;
    this.fileName = fileName;
    this.parentFodlerId = parentFolderId;
  }
}
