class EFBoxfile {
  fileId: string;
  fileName: string;
  parentFodlerId: string;
  content: BlobPropertyBag;

  constructor(
    fileId: string,
    fileName: string,
    parentFolderId: string,
    content: BlobPropertyBag,
  ) {
    this.fileId = fileId;
    this.fileName = fileName;
    this.parentFodlerId = parentFolderId;
    this.content = content;
  }
}
