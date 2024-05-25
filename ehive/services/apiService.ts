async function getHiveByUserEmail(email: string): Promise<any> {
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

export { getHiveByUserEmail };
