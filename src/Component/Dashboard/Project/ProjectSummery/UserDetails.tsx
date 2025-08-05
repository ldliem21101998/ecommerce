import { Image, LI, UL } from "../../../../AbstractElements";
import { dynamicImage } from "../../../../Service";

const UserDetails = ({ data }: any) => {
  return (
    <div className="user-details customers">
      <UL className="simple-list flex-row">
        {data.teams.map((item:string, i:number) => (
          <LI className="d-inline-block" key={i}>
            <Image src={dynamicImage(`dashboard-3/user/${item}`)} alt="user" />
          </LI>
        ))}
      </UL>
    </div>
  );
};

export default UserDetails;
