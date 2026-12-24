import { useEffect, useState } from "react";
import { ExternalLink, FileJson, ImagePlus, Undo2 } from "lucide-react";

import { getFileName } from "../../utils/article.util";
import { showError } from "../../utils/toast";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const isAccepted = (file, isImage) =>
  isImage ? file.type.startsWith("image/") : file.name.toLowerCase().endsWith(".json");

/** `name` holds the saved URL and `${name}_file` the newly picked file. */
const ArticleFileField = ({ name, title, accept, hint, form }) => {
  const id = `${name}_file`;
  const isImage = name === "image";
  const file = form.values[id];
  const savedUrl = form.values[name];
  const error = form.touched[id] && form.errors[id];
  const Icon = isImage ? ImagePlus : FileJson;

  const [filePreview, setFilePreview] = useState("");
  const preview = isImage && (file ? filePreview : savedUrl);
  const fileName = file?.name ?? (savedUrl && getFileName(savedUrl));

  useEffect(() => () => URL.revokeObjectURL(filePreview), [filePreview]);

  const handleChange = (event) => {
    const selected = event.target.files?.[0];
    event.target.value = "";
    if (!selected) return;

    if (!isAccepted(selected, isImage)) {
      showError(isImage ? "Please choose an image" : "Please choose a .json file");
      return;
    }
    if (selected.size > MAX_FILE_SIZE) {
      showError("File must not exceed 5 MB");
      return;
    }

    if (isImage) setFilePreview(URL.createObjectURL(selected));
    form.setFieldValue(id, selected);
  };

  return (
    <div className="article-file">
      <span className="quote-field__label">{title}</span>

      <div className="article-file__box" data-invalid={Boolean(error)}>
        <label className="article-file__picker">
          <input
            id={id}
            type="file"
            accept={accept}
            aria-label={title}
            aria-describedby={error ? `${id}-error` : undefined}
            onChange={handleChange}
          />
          <span className="article-file__preview">
            {preview ? <img src={preview} alt="" /> : <Icon size={22} />}
          </span>
          <span className="article-file__text">
            <strong>{fileName || "Choose a file"}</strong>
            {fileName ? "Click to replace" : hint}
          </span>
        </label>

        {file && (
          <button
            type="button"
            className="admin-icon-btn"
            aria-label={`Undo ${title.toLowerCase()} selection`}
            onClick={() => form.setFieldValue(id, null)}
          >
            <Undo2 size={17} />
          </button>
        )}
        {!file && savedUrl && (
          <a
            href={savedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="admin-icon-btn article-file__open"
            aria-label={`Open ${title.toLowerCase()}`}
          >
            <ExternalLink size={17} />
          </a>
        )}
      </div>

      {error && (
        <p id={`${id}-error`} className="quote-field__error">
          {error}
        </p>
      )}
    </div>
  );
};

export default ArticleFileField;
