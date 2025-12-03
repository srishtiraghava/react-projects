import {Client,Databases,ID,Query} from 'appwrite'
const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const TABLE_ID = import.meta.env.VITE_APPWRITE_TABLE_ID;
const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;

const client= new Client()
    .setEndpoint('https://cloud.appwrite.io/v1') // Your Appwrite Endpoint
    .setProject(PROJECT_ID);  
    const database = new Databases(client)             

export const updateSearchCount = async(searchTerm,movie)=>{
  //1. use appwrite SDK to check if the search term exists in database
  try{
    const result = await database.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: TABLE_ID,
      queries: [Query.equal('searchTerm', searchTerm)],
    });
  //2. if exists, update the count
    if(result.documents.length>0){
      const doc = result.documents[0];
      await database.updateDocument({
        databaseId: DATABASE_ID,
        collectionId: TABLE_ID,
        documentId: doc.$id,
        data: {
          count: doc.count + 1,
        },
      });
  }
  //3. if not exists, create a new entry with count 1
  else{
    await database.createDocument({
      databaseId: DATABASE_ID,
      collectionId: TABLE_ID,
      documentId: ID.unique(),
      data: {
        searchTerm,
        count:1,
        movie_id:movie.id,
        poster_url:`https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      },
    })
  }
  }
catch(error){
    console.error(error);
    throw error;
  }
  //2. if exists, update the count
  //3. if not exists, create a new entry with count 1
}
export const getTrendingMovies = async()=>{
  try{
    const result = await database.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: TABLE_ID,
      queries: [
        Query.limit(5),
        Query.orderDesc('count')
      ],
    })
return result.documents;
  }catch(error){
    console.error(error);
    return [];
  }
}