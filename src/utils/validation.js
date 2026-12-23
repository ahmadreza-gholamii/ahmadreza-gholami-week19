const ADDITIONAL_PHONE_TYPES = ["work", "main", "other"];

const normalizePhone = (phone) => {
  return phone.replace(/\D/g, "").replace(/^(?:0098|98)/, "0");
};

const findDuplicatePhonePath = (phoneNumbers, contacts, selectedContact) => {
  const existingNumbers = new Set(
    contacts
      .filter((contact) => contact.id !== selectedContact?.id)
      .flatMap((contact) => [
        contact.phone,
        ...(Array.isArray(contact.additionalPhones)
          ? contact.additionalPhones.map((phone) => phone?.number)
          : []),
      ])
      .filter((phone) => typeof phone === "string" && phone.trim())
      .map(normalizePhone),
  );
  const submittedNumbers = new Set();

  for (const { path, value } of phoneNumbers) {
    if (typeof value !== "string" || !value.trim()) continue;

    const normalizedPhone = normalizePhone(value);
    if (
      existingNumbers.has(normalizedPhone) ||
      submittedNumbers.has(normalizedPhone)
    ) {
      return path;
    }
    submittedNumbers.add(normalizedPhone);
  }

  return null;
};

const getAdditionalPhonesForForm = (additionalPhones) => {
  const savedPhones = Array.isArray(additionalPhones) ? additionalPhones : [];
  const phonesByType = new Map(
    savedPhones.map(({ type, number }) => [type, number || ""]),
  );
  const lastTypeIndex = savedPhones.reduce(
    (lastIndex, phone) =>
      Math.max(lastIndex, ADDITIONAL_PHONE_TYPES.indexOf(phone.type)),
    -1,
  );

  return ADDITIONAL_PHONE_TYPES.slice(0, lastTypeIndex + 1).map((type) => ({
    type,
    number: phonesByType.get(type) || "",
  }));
};

export {
  ADDITIONAL_PHONE_TYPES,
  findDuplicatePhonePath,
  getAdditionalPhonesForForm,
  normalizePhone,
};
