const container = document.getElementById("main");
const form = document.getElementById("customerForm");

const otherOption = document.getElementById("choosenOther");

const successPart = document.getElementById("success");

const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const addressFirst = document.getElementById("street1");
const addressSecond = document.getElementById("street2");
const city = document.getElementById("city");
const stateProvince = document.getElementById("state");

const postalCode = document.getElementById("postal");
const phone = document.getElementById("phone");
const email = document.getElementById("email");
const howHeard = document.getElementById("howHeard");
const feedback = document.getElementById("feedback");
const suggestions = document.getElementById("suggestions");
const checkbox = document.getElementById("checkbox");
const table = document.getElementById("referenceTable");

const submitBtn = document.getElementById("submitBtn");

const getReferencesData = () => {
  const rows = table.querySelectorAll("tbody tr");
  const references = [...rows].map((row) => {
    return {
      fullName: row.querySelector(".ref-fullname").value,
      Address: row.querySelector(".ref-address").value,
      ContactNum: row.querySelector(".ref-contact").value,
    };
  });
  return references;
};

const scrollToFirstError = () => {
  const firstError = document.querySelector(".errorState");
  if (firstError) {
    firstError.scrollIntoView({ behavior: "smooth", block: "center" });
  }
};
const addError = (groupId, errorId) => {
  const group = document.getElementById(groupId);
  const error = document.getElementById(errorId);

  group.classList.add("errorState");
  error.style.display = "block";
};

const addBgError = (groupId) => {
  const group = document.getElementById(groupId);
  group.style.backgroundColor = "rgb(255, 237, 237)";
};

const clearError = (groupId, errorId) => {
  const group = document.getElementById(groupId);
  const error = document.getElementById(errorId);

  group.classList.remove("errorState");
  error.style.display = "none";
};

howHeard.addEventListener("change", () => {
  howHeard.value === "Other"
    ? (otherOption.style.display = "grid")
    : (otherOption.style.display = "none");
});

const validateForm = () => {
  let isValid = true;

  if (!firstName.value.trim() || !lastName.value.trim()) {
    addError("nameGroup", "nameError");
    addBgError("nameGroup");
    isValid = false;
  } else {
    clearError("nameGroup", "nameError");
  }

  if (
    !addressFirst.value.trim() ||
    !addressSecond.value.trim() ||
    !city.value.trim() ||
    !stateProvince.value.trim() ||
    !postalCode.value.trim()
  ) {
    addError("addressGroup", "addressError");
    addBgError("addressGroup");
    isValid = false;
  } else {
    clearError("addressGroup", "addressError");
  }

  !phone.value.trim()
    ? (addError("phoneGroup", "phoneError"),
      addBgError("phoneGroup"),
      (isValid = false))
    : clearError("phoneGroup", "phoneError");

  !email.value.trim()
    ? (addError("emailGroup", "emailError"),
      addBgError("emailGroup"),
      (isValid = false))
    : clearError("emailGroup", "emailError");

  if (!howHeard.value.trim()) {
    addError("howHeard", "howdidError");
    addBgError("howHeard");
    isValid = false;
  } else if (
    howHeard.value === "Other" &&
    !document.getElementById("choosenOther").value.trim()
  ) {
    addError("howHeard", "howdidError");
    addBgError("howHeard");
    isValid = false;
  } else {
    clearError("howHeard", "howdidError");
  }

  return !isValid ? scrollToFirstError() : isValid;
};

const getDataObj = () => {
  return {
    firstName: firstName.value.trim(),
    lastName: lastName.value.trim(),
    addressFirst: addressFirst.value.trim(),
    addressSecond: addressSecond.value.trim(),
    city: city.value.trim(),
    stateProvince: stateProvince.value.trim(),
    postalCode: postalCode.value.trim(),
    phone: phone.value.trim(),
    email: email.value.trim(),
    howHeard: howHeard.value.trim(),
    feedback: feedback.value.trim(),
    suggestions: suggestions.value.trim(),
    checkbox: checkbox.value.trim(),
    tableInfo: getReferencesData(),
  };
};

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (validateForm()) {
    console.log("Valid Form!");
    const dataObj = getDataObj();
    console.log(dataObj);
    console.log(getReferencesData());
    container.style.display = "none";
    successPart.style.display = "block";
    form.reset();
  }
});
