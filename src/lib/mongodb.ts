import "server-only";
import { MongoClient } from "mongodb";

// 링크 하나의 클릭 수 문서: _id는 링크 id (예: "github")
export type ClickDoc = { _id: string; count: number };

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("MONGODB_URI 환경 변수가 없습니다. .env.local을 확인해 주세요.");
}

// 개발 중 핫 리로드 때마다 연결이 새로 생기지 않도록 전역에 한 번만 만들어 재사용
const globalForMongo = globalThis as unknown as { _mongoClient?: Promise<MongoClient> };
const clientPromise = (globalForMongo._mongoClient ??= new MongoClient(uri).connect());

export async function getClicksCollection() {
  const client = await clientPromise;
  // URI에 적힌 데이터베이스(linknamu) 사용
  return client.db().collection<ClickDoc>("clicks");
}
