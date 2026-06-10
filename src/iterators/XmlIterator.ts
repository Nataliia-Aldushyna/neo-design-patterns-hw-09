import { readFileSync } from "fs";
import { UserData } from "../data/UserData";

export class XmlIterator implements Iterable<UserData> {
  private users: UserData[] = [];

  constructor(filePath: string) {
    const content = readFileSync(filePath, "utf-8");

    const userBlocks = content.match(/<user>[\s\S]*?<\/user>/g) ?? [];

    this.users = userBlocks.map((block) => ({
      id: Number(this.extractValue(block, "id")),
      name: this.extractValue(block, "name"),
      email: this.extractValue(block, "email"),
      phone: this.extractValue(block, "phone"),
    }));
  }

  private extractValue(block: string, tag: string): string {
    const regex = new RegExp(`<${tag}>(.*?)</${tag}>`);
    return regex.exec(block)?.[1] ?? "";
  }

  *[Symbol.iterator](): Iterator<UserData> {
    for (const user of this.users) {
      yield user;
    }
  }
}