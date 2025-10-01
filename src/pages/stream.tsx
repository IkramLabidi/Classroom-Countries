import { Button } from "../components/button";
import { Card } from "../components/card";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaPencilAlt } from "react-icons/fa";

export function StreamPage() {
  return (
    <div className="max-w-xl w-full">
      <Card>
        <div className="flex w-full flex-col gap-2">
          <div className="w-full flex items-center justify-between">
            <h3>Class Code</h3>
            <BsThreeDotsVertical />
          </div>
          <div className="flex justify-between items-center">
            <div className="text-blue-700 font-bold">3c43tpcw</div>
            <Button
              onClick={() => {
                console.log("clicked");
              }}
            >
              <FaPencilAlt />
              edit
            </Button>

            <Button
              onClick={() => {
                console.log("clicked");
              }}
            >
              Copy
            </Button>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex w-full flex-col gap-2">
          <div className="w-full flex items-center justify-between">
            <h3>Upcoming</h3>
          </div>
          <div className=" font-bold">No work due soon</div>
        </div>
      </Card>
    </div>
  );
}
