import BusinessCard from "@/components/BusinessCard";
import React, { useState } from "react";
import { Text, View } from "react-native";

interface Employee {
  name: string;
  job: string;
  email: string;
  image: string;
}

export default function Homework02() {
  const [employees, setEmployees] = useState<Employee[]>([
    {
      name: "Duong",
      email: "duong@gmail.com",
      image:
        "https://gratisography.com/wp-content/uploads/2024/11/gratisography-augmented-reality-800x525.jpg",
      job: "developer",
    },
    {
      name: "Linh",
      email: "linh@gmail.com",
      image:
        "https://gratisography.com/wp-content/uploads/2024/11/gratisography-augmented-reality-800x525.jpg",
      job: "teacher",
    },
  ]);
  return (
    <View>
      <Text>Homework02</Text>
      {employees.map((e, index) => (
        <BusinessCard
          key={index}
          name={e.name}
          job={e.job}
          email={e.email}
          image={e.image}
        />
      ))}
    </View>
  );
}
