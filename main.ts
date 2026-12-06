import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Bara, kucing oranye penjaga mercusuar, menaiki seratus anak tangga setiap senja dan menekan saklar lampu dengan kaki depannya. Pak Ranu, penjaga lamanya, meninggal musim lalu, tetapi Bara tetap bertugas, seolah lelaki tua itu hanya pergi membeli ikan.

Suatu malam badai datang. Lampu berkedip dua kali, lalu padam; bohlamnya pecah. Bara menekan saklar berulang-ulang, tetapi ruangan tetap gelap. Di laut, perahu Pak Darma berayun menuju karang hitam.

Bara menuruni tangga licin, melompat ke dermaga, dan menggigit tali lonceng kabut. Ia menariknya dengan berat badannya, lagi dan lagi. Dentangnya memotong bunyi ombak; perahu itu berbelok mengikuti bunyi dan masuk pelabuhan dengan selamat.

Pagi harinya, nelayan menemukan Bara tertidur basah kuyup di bawah lonceng, dan di depan pintu tergeletak kepala ikan, sisihan Pak Ranu seperti dulu. Sejak senja itu, anak Pak Darma yang menyalakan lampu; Bara naik bersamanya, tidak lagi sendirian.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
