import { useState } from "react";
import { X } from "lucide-react";

const FormTagsInput = ({ id, title, form, placeholder, maxTags }) => {
  const [input, setInput] = useState("");
  const tags = form.values[id];
  const isFull = tags.length >= maxTags;

  const commitInput = () => {
    const tag = input.trim();
    if (tag && !isFull && !tags.includes(tag)) form.setFieldValue(id, [...tags, tag]);
    setInput("");
  };

  const removeTag = (removed) =>
    form.setFieldValue(
      id,
      tags.filter((tag) => tag !== removed),
    );

  const handleKeyDown = (event) => {
    // Enter also confirms Vietnamese or Japanese input, which must not add a tag.
    if (event.nativeEvent.isComposing) return;

    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      commitInput();
    } else if (event.key === "Backspace" && !input && tags.length > 0) {
      removeTag(tags.at(-1));
    }
  };

  return (
    <div className="tags-field">
      <label className="quote-field__label" htmlFor={id}>
        {title}
      </label>
      <div className="tags-field__control">
        {tags.map((tag) => (
          <span key={tag} className="tags-field__tag">
            {tag}
            <button type="button" aria-label={`Remove ${tag}`} onClick={() => removeTag(tag)}>
              <X size={13} />
            </button>
          </span>
        ))}
        <input
          id={id}
          type="text"
          value={input}
          autoComplete="off"
          placeholder={isFull ? "" : placeholder}
          readOnly={isFull}
          aria-describedby={`${id}-hint`}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={commitInput}
        />
      </div>
      <p id={`${id}-hint`} className="tags-field__hint">
        Press Enter or comma to add. {tags.length}/{maxTags} used.
      </p>
    </div>
  );
};

export default FormTagsInput;
