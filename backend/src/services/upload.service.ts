export async function uploadAsset(fileName: string) {
  return {
    publicUrl: `https://cdn.example.com/${fileName}`
  };
}

