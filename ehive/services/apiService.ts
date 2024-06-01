async function getHivesByUserEmail(email: string): Promise<any> {
  try {
    const response = await fetch(
      `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-get-hive-by-user-email/${email}`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Erro ao obter dados do servidor:", error);
    throw error;
  }
}

async function getUserByEmail(email: string): Promise<any> {
  try {
    const response = await fetch(
      `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-get-user-by-email/${email}`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Erro ao obter dados do servidor:", error);
    throw error;
  }
}

async function updateUserProfile(formData: {
  name: string;
  description: string;
  avatar: string;
}): Promise<any> {
  console.log("formData", formData);
  try {
    const response = await fetch(
      `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-update-user-description`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      }
    );

    const responseData = await response.json();
    console.log("response", responseData);
    return responseData;
  } catch (error) {
    console.error("Erro ao obter dados do servidor:", error);
    throw error;
  }
}

async function setUserHive(
  name: string,
  code: string,
  beeSpeciesId: string,
  userId: string
): Promise<any> {
  try {
    const response = await fetch(
      `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-create-hive`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, code, beeSpeciesId, userId, details: "" }),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Erro ao obter dados do servidor:", error);
    throw error;
  }
}

async function getHiveDetailsByID(
  hiveId: string,
  quantity: number
): Promise<any> {
  try {
    const response = await fetch(
      `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-get-environment-by-hive/${hiveId}?take=${quantity}`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Erro ao obter dados do servidor:", error);
    throw error;
  }
}

export {
  getHivesByUserEmail,
  getUserByEmail,
  updateUserProfile,
  setUserHive,
  getHiveDetailsByID,
};
