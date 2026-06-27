"use client";

import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../shadcnui/popover";
import { Button } from "../shadcnui/button";
import { Calendar } from "../shadcnui/calendar";
import {
  formatDistanceToNow,
  isBefore,
  isFuture,
  startOfTomorrow,
} from "date-fns";

const Basic = () => {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState<Date | undefined>(undefined);

  return (
    <>
      <div className="grid gap-5 text-center">
        <h1 className="text-xl font-medium">
          {date ?
            isBefore(date, new Date()) ?
              `You is ${formatDistanceToNow(date, { addSuffix: false })} `
            : `You will be ${formatDistanceToNow(date, { addSuffix: false })}`
          : "Select your date of birth"}
        </h1>

        <div className="">
          <Popover
            open={open}
            onOpenChange={setOpen}>
            <PopoverTrigger
              render={
                <Button
                  variant="outline"
                  id="date"
                  className="w-full justify-start font-normal">
                  {date ? date.toLocaleDateString() : "Select date"}
                </Button>
              }
            />
            <PopoverContent
              className="w-auto overflow-hidden p-0"
              align="end">
              <Calendar
                className="w-full text-center"
                mode="single"
                selected={date}
                defaultMonth={date}
                captionLayout="dropdown"
                onSelect={(date) => {
                  setDate(date);
                  setOpen(false);
                }}
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </>
  );
};

export default Basic;
