export class EFBoxFile {
  fileId: string;
  fileName: string;
  parentFolderId: string;

  constructor(fileId: string, fileName: string, parentFolderId: string) {
    this.fileId = fileId;
    this.fileName = fileName;
    this.parentFolderId = parentFolderId;
  }
}
