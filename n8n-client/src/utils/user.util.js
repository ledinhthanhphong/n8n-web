export const getInitials = (name = "") => {
  const words = name.trim().split(/\s+/);
  const letters = words.length > 1 ? [words[0], words.at(-1)] : words;

  return letters.map((word) => word.charAt(0).toUpperCase()).join("");
};

export const toUserFormValues = ({ display_name, email, phone, status }) => ({
  display_name: display_name ?? "",
  email: email ?? "",
  phone: phone ?? "",
  status,
});
