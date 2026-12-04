import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Di ujung Pasar Senja, Laila menjahit payung rusak di bawah lampu minyak: meja kayu, jarum, dan benang merah, kuning, biru. Setiap hujan, payung datang silih berganti—kecuali satu. Payung kuning Pak Darma selalu kembali, rusuknya bengkok di tempat yang sama. Laila menjahitnya, Pak Darma tersenyum, lalu berkata, 'Besok hujan lagi, kan?' Malam keseratus, Laila mengembalikan payung itu utuh. Tak ada lagi yang bisa diperbaiki. Pak Darma menatapnya lama. 'Istriku yang memilih warna ini,' katanya pelan. 'Kalau payung ini sembuh, aku tak punya alasan datang lagi.' Ia pergi tanpa menoleh, meninggalkan payung itu di atas meja. Hujan turun deras. Keesokan malam, Pak Darma tak datang. Laila menutup lapak, lalu dengan jemari gemetar membengkokkan sedikit rusuk payung kuning itu. Besok pagi, ia akan mengetuk pintu rumah Pak Darma—dan berkata, 'Payungmu rusak lagi.'`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
