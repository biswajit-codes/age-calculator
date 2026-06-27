import Advance from "@/components/AgeCalculator/Advance";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/shadcnui/card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Advance | Age Calculator",
  description: "Find Your Exact Age Online in Just One Click!",
};

const page = () => {
  return (
    <section className="grid h-dvh place-items-center">
      <Card className="min-w-xs text-center">
        <CardHeader
          className=""
          style={{ fontFamily: "Georgia, serif" }}>
          <CardTitle className="text-2xl font-medium">
            Advance Age Calculator
          </CardTitle>
        </CardHeader>

        <CardContent>
          <Advance />
        </CardContent>
      </Card>
    </section>
  );
};

export default page;
