import classNames from "classnames";
import { useEffect, useState } from "react";
import { search } from "../../services/FolderService";
import { useToastStore } from "../../store/ToastStore";
import { ToastType } from "../../objects/enums/ToastType";
import { LoadingDisc } from "../../assets/LoadingDisc";
import { SearchResponse } from "../../objects/EFBoxFolder";
import { FolderSvg } from "../../assets/FolderSvg";
import { FileSvg } from "../../assets/FileSvg";

import "../../styles/search.css";
import { Link } from "react-router-dom";
import { useFileMetaStore } from "../../store/FileMetaStore";

interface SearchProps {
  searchQuery: string;
  visible: string;
  hide: () => void;
}

export function Search({ searchQuery, visible, hide }: SearchProps) {
  const [query, setQuery] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [searchResponse, setSearchResponse] = useState<SearchResponse | null>(
    null,
  );
  const showToast = useToastStore((s) => s.showToast);
  const showFileMeta = useFileMetaStore((s) => s.showFileMeta);

  useEffect(() => {
    setQuery(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    setTimeout(() => {
      if (!visible) return;
    }, 500);

    handleSearch();
  }, [visible]);

  const handleSearch = async () => {
    if (query === "") {
      setTimeout(() => {
        if (query === "") return;
      }, 500);
    }

    setLoading(true);

    const response = await search(query);

    setLoading(false);
    if (!response.success) {
      showToast(ToastType.ERROR, "Error search folders", response.error);
      return;
    }

    if (response.success && response.response) {
      console.log(response.response);
      setSearchResponse(response.response);
    }

    setLoading(false);
  };

  const handleShowFile = (
    fileId: string,
    fileName: string,
    parentFolder: string,
  ) => {
    showFileMeta(fileId, fileName, parentFolder, () => {});
  };

  return (
    <div className={classNames("overlay", visible)} onClick={hide}>
      <div
        className={classNames("modal", "search-modal")}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Search</h2>
        <span className="button-row">
          <input
            className="search-input"
            type="text"
            placeholder="Search your folders"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="folder-and-file-button" onClick={handleSearch}>
            Search
          </button>
        </span>
        {loading || searchResponse === null ? (
          <LoadingDisc loading={loading} />
        ) : (
          <div className="response">
            <h4>Folders matching "{query}":</h4>
            <ul>
              {searchResponse.folders && searchResponse.folders.length > 0 ? (
                searchResponse.folders.map((f) => (
                  <Link key={f.folderId} to={`/folder/${f.folderId}`}>
                    <li key={f.folderId}>
                      <FolderSvg />
                      {f.name}
                    </li>
                  </Link>
                ))
              ) : (
                <i>No folder matching this query.</i>
              )}
            </ul>
            <h4>Files matching "{query}":</h4>
            <ul>
              {searchResponse.files && searchResponse.files.length > 0 ? (
                searchResponse.files.map((f) => (
                  <button
                    className="transparent"
                    onClick={() =>
                      handleShowFile(f.fileId, f.fileName, f.parentFolderId)
                    }
                  >
                    <li key={f.fileId}>
                      <FileSvg />
                      {f.fileName}
                    </li>
                  </button>
                ))
              ) : (
                <i>No files matching this query.</i>
              )}
            </ul>
          </div>
        )}
        <button onClick={hide} className="cancel-button">
          Close
        </button>
      </div>
    </div>
  );
}
