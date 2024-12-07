import { Alert } from "react-native";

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

async function updateUserProfile(
  email: string,
  name: string,
  description: string,
  avatar: string
): Promise<any> {
  try {
    console.log("avatarrrr", avatar);
    if (avatar !== "") {
      console.log("Enviando imagem de perfil");
      const formData = new FormData();
      // @ts-expect-error
      formData.append("image", {
        uri: avatar,
        name: "image.jpg",
        type: "image/jpg",
      });

      try {
        const response = await fetch(
          `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-add-image-to-user/${email}`,
          {
            method: "POST",
            body: formData,
            headers: {},
          }
        );

        if (!response.ok) {
          throw new Error("Erro ao enviar imagem");
        }

        console.log("Imagem enviada com sucesso");
      } catch (error) {
        console.error("Erro ao enviar imagem:", error);
        Alert.alert("Erro", `Erro ao enviar imagem: ${error}`);
      }
    }
    const response = await fetch(
      `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-update-user-by-email/${email}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, description }),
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

async function deleteHiveByID(hiveId: string): Promise<any> {
  try {
    console.log("Deletando colmeia com IDapi service", hiveId);
    const response = await fetch(
      `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-delete-hive-by-id/${hiveId}`,
      {
        method: "DELETE",
      }
    );
    const data = await response.json();
    console.log("responseDELETE", data);
    return data;
  } catch (error) {
    console.error("Erro ao obter dados do servidor:", error);
    throw error;
  }
}

async function updateDetails(
  hiveId: string,
  name: string,
  details: string
): Promise<any> {
  try {
    const response = await fetch(
      `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-update-hive-by-id/${hiveId}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, details }),
      }
    );

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Erro ao obter dados do servidor:", error);
    throw error;
  }
}

async function updateExpoTokenByEmail(
  email: string,
  expoToken: string
): Promise<any> {
  try {
    const response = await fetch(
      `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-update-user-expo-token-by-email/${email}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ expoToken }),
      }
    );

    const data = await response.json();
    console.log("response", data);
    return data;
  } catch (error) {
    console.error("Erro ao obter dados do servidor:", error);
    throw error;
  }
}

export const setHiveForRental = async (rentalData: any) => {
  try {
    //TODO: CRIAR A FUNÇÃO REAL, ESSA AQ É SÓ UM EXEMPLO N SEI COMO ESTÁ NO BACKEND TEM QUE INTEGRAR
    const response = await fetch(
      `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-create-rental`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(rentalData),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
};

async function setServiceAvailability(serviceData: any): Promise<any> {
  try {
    const response = await fetch(
      `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-create-service`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(serviceData),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
}

export {
  getHivesByUserEmail,
  getUserByEmail,
  updateUserProfile,
  setUserHive,
  getHiveDetailsByID,
  deleteHiveByID,
  updateDetails,
  updateExpoTokenByEmail,
  setServiceAvailability,
};
