import { BASEURL } from "./Vars";

import { EFBoxFolderMeta } from "../objects/EFBoxFolderMeta";
import { EFBoxFolder, SearchResponse } from "../objects/EFBoxFolder";
import { EFBoxFile } from "../objects/EFBoxFile";

const BASE_FOLDER_URL = BASEURL + "/folder";

const GET_FOLDER_URL = BASE_FOLDER_URL + "/browse?folderID=";
const CREATE_FOLDER_URL = BASE_FOLDER_URL + "/create";
const DELETE_FOLDER_URL = BASE_FOLDER_URL + "/delete?folderID=";
const CHANGE_NAME_URL = BASE_FOLDER_URL + "/change-name";
const SEARCH_URL = BASE_FOLDER_URL + "/search/"; // + query

export async function browseFolderMeta(folderId: string): Promise<{
  success: boolean;
  error: string;
  folder: EFBoxFolderMeta | null;
}> {
  try {
    const response = await fetch(`${GET_FOLDER_URL}${folderId}`, {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message);
    }

    const json = await response.json();
    const files = json?.fileHashes
      ? new Map(Object.entries(json.fileHashes))
      : new Map();

    const folderPromises = json.folderIDs
      ? json.folderIDs.map(async (fId: string) => {
          const subFolder = await convertToFolderMeta(fId);
          return subFolder;
        })
      : [];

    const folders = await Promise.all(folderPromises);

    const folder: EFBoxFolderMeta = new EFBoxFolderMeta(
      json.folderID,
      json.name,
      folders,
      files,
    );

    return { success: true, error: "", folder: folder };
  } catch (e: any) {
    return { success: false, error: e.message, folder: null };
  }
}

async function convertToFolderMeta(folderID: string) {
  const folderResponse: {
    success: boolean;
    error: string;
    folder: EFBoxFolderMeta | null;
  } = await browseFolderMeta(folderID);
  return folderResponse.folder;
}

export async function browseFolder(folderId: string): Promise<{
  success: boolean;
  error: string;
  folder: EFBoxFolder | null;
}> {
  try {
    const response = await fetch(`${GET_FOLDER_URL}${folderId}`, {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message);
    }

    const json = await response.json();
    const files: [string, string][] = json?.fileHashes
      ? Array.from(Object.entries(json.fileHashes))
      : [];
    const folderPromises = json.folderIDs
      ? json.folderIDs.map(async (fId: string) => {
          const subFolder = await browseFolder(fId);
          return subFolder?.folder;
        })
      : [];

    const folders = await Promise.all(folderPromises);

    const folder: EFBoxFolder = new EFBoxFolder(
      json.folderID,
      json.name,
      json?.parentID ?? "",
      folders as EFBoxFolder[],
      files.map((f) => {
        return new EFBoxFile(f[0], f[1], json.folderID);
      }),
    );

    return { success: true, error: "", folder: folder };
  } catch (e: any) {
    return { success: false, error: e.message, folder: null };
  }
}

export async function createFolder(folderName: string, parentFolderId: string) {
  try {
    const response = await fetch(
      `${CREATE_FOLDER_URL}?folderName=${encodeURIComponent(folderName)}&parentFolderID=${parentFolderId}`,
      {
        method: "POST",
        credentials: "include",
      },
    );

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message);
    }

    const json = await response.json();
    const newFolder: EFBoxFolder = new EFBoxFolder(
      json.folderID,
      json.name,
      json?.parentFolderID ?? "",
      [],
      [],
    );
    return { success: true, error: "", folder: newFolder };
  } catch (e: any) {
    return { success: false, error: e.message, folder: null };
  }
}

export async function deleteFolder(
  folderId: string,
): Promise<{ success: boolean; message: string }> {
  try {
    const response = await fetch(`${DELETE_FOLDER_URL}${folderId}`, {
      method: "DELETE",
      credentials: "include",
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message);
    }

    const message = await response.text();
    return { success: true, message: message };
  } catch (e: any) {
    return { success: false, message: e.message };
  }
}

export async function changeFolderName(folderId: string, newName: string) {
  try {
    const response = await fetch(
      `${CHANGE_NAME_URL}?folderID=${folderId}&newName=${newName}`,
      {
        method: "PUT",
        credentials: "include",
      },
    );

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message);
    }
    const json = await response.json();
    const files: [string, string][] = json?.fileHashes
      ? Array.from(Object.entries(json.fileHashes))
      : [];
    const folderPromises = json.folderIDs
      ? json.folderIDs.map(async (fId: string) => {
          const subFolder = await browseFolder(fId);
          return subFolder?.folder;
        })
      : [];

    const folders = await Promise.all(folderPromises);

    const folder: EFBoxFolder = new EFBoxFolder(
      json.folderID,
      json.name,
      json?.parentID ?? "",
      folders as EFBoxFolder[],
      files.map((f) => {
        return new EFBoxFile(f[0], f[1], json.folderID);
      }),
    );

    return { success: true, error: "", folder: folder };
  } catch (e: any) {
    return { success: false, error: e.message, folder: null };
  }
}

export async function search(query: string) {
  try {
    const response = await fetch(`${SEARCH_URL}${query}`, {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message);
    }

    const j = await response.json();
    const folders: EFBoxFolder[] = j.folders.map(
      (f: any) =>
        new EFBoxFolder(
          f.folderID,
          f.name,
          f.parentID,
          f.folderIDs,
          f.fileHashes,
        ),
    );

    const files: EFBoxFile[] = j.files.map(
      (f: any) => new EFBoxFile(f.fileID, f.filename, f.parentFolder),
    );
    const searchResponse = new SearchResponse(folders, files);

    return { success: true, error: "", response: searchResponse };
  } catch (e: any) {
    return { success: false, error: e.message, response: null };
  }
}
