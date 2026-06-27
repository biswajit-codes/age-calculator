import Basic from "@/components/AgeCalculator/Basic";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/shadcnui/card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Basic | Age Calculator",
  description: "Find Your Exact Age Online in Just One Click!",
};

const page = () => {
  return (
    <section className="grid h-dvh place-items-center">
      <Card className="min-w-xs text-center">
        <CardHeader
          className=""
          style={{ fontFamily: "Georgia, serif" }}>
          <CardTitle className="text-2xl font-bold">
            Basic Age Calculator
          </CardTitle>
        </CardHeader>

        <CardContent>
          <Basic />
        </CardContent>
      </Card>
    </section>
  );
};

export default page;
