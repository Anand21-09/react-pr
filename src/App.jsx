import React from "react";
import { Bookmark } from "lucide-react";
import Card from "./components/Card";
//import User from "./components/User";
const App = () => {
  const jobs = [
    {
      id: 1,
      brandLogo:
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAR4AAACwCAMAAADudvHOAAAAvVBMVEX///8AAAD4mR2goKD4kgD4lAA2Njb4kQD6+vr4lxPj4+P4lgz+8eZ5eXnU1NTw8PD/+/fq6uqNjY2pqakvLy/Dw8Pk5OS7u7uTk5NaWlrc3Nz7xY77zZ77yZxycnKLi4tOTk6AgIAhISHMzMxDQ0P94sf6unb806v96NNpaWmxsbEoKCi8vLwTExNjY2Ompqb938P5pkT82rf6t3D5p0gaGhr7wYX5rVv5pUX4nzL+6tn817L4ojj6tWn5rVd1HncaAAAHCklEQVR4nO2ca1fqOhBApSS2pQUKikDpQUEoD4+KwkUR8P//rNsWUKCZUqCPQzL7m2tl0WSbx2Sa9OoKQRAEQRAEQRAEQRAEQRAEQRAEQRAESRylVBnWys3B4KEzGDTvs8OCoqRdp38DpTRsPWT8PDWzpuiKFLN8zVCz4bZVENhQKRvkZsV1tph2NdPBzB90s6ImoKBSK6Qch/9u0q5t0tw8h7fjUC+lXeEkKQ6OkuPQfky7zslRuD3WjsPftGudFJUT5Ijj5+9pdjKZQto1T4LCqXYy1wKEiKXjlqwdWmlXPn5Y26vQcD+8sufYybykXf2YuTvLTiZjpt2AeHk5Uw/fs48Z3Pjn5/8O6HnmevFqwg2vD3NeEaXSCvLD8+RcBFvd3N5yKgGCaqlVPn7AZWt/vwlvOwapVDwZOuwmP/nTXaCfJ34nH2hssXI5LcgPv3qG7AYzd+LgNHWXdK0Tg90jOuzCUMKM37QYe+qpsAtXAT3VZOucIG1me4HCUATJb1a+xmpuHSisAHqyiVY5UcpPR/QG8fRcFXNm5fW++dL58XQNlgXS9Tzr2aAUS7nKsJYftOAXoMD7ZRH0hAH1BIJ6AkE9gaCeQFAPC6VUqFRr+Tp0MEpUPXePw9qgcyjZLKAepXLTPHyKTkg9xWqevVNFPVd3IY5eCqunetLrdjH0KK8nntQQQs/w5GMsAujJnXGKhX89wBsL1OMS9IoY9ShHH2kWSY9y7gkfvvUctNPu1Jv3teywykjbc6/nPlBNJ181S5uX6AImNIJOfD/d717+E09PEQ4G26/7Ry/E0wOfnWv6X+gIpwe+LjBklBZOT/0YO8LpAU/tso9TiqanBdgBXrOLpgfqPMBRZaA0r3oej+s8oukpA+0FDviIdvwJyroDR02huzu86gGaC50thMYip3qgZR04twumFDnVA+1GoQt+0Ac27hOtdWLcAM3NA+Whd6fNRGudGNBtHEAPGGJDg/HCaQHNBc41Q2EAr3dOoLnklllagTNDfF6qAL9lxCwdcJ+bz9u2YJaZteUqBp2C4nJ0vR7TGwI/m8Vl5AO/OfaXhS4rreHxU2Lw7dnyftFD32jhMfTJwc3dW4sKBw+3ADfkLpqA5u74gcLrbTgcXsAtbY/az2pUAPP123AYOjPvAm5otyqFO/MxG+Rwx2farYmc0z+KxSKXdnMiJ1I9/HWfwNF1LPxtLUpR6uFwbQ/7hd0Q8HibHf58D5sXcLriM6kBbkuZNMHVjtfP7x5z3NvLubPSIB0uMxouxfCXk9azi//lIc/fLjTD3qXYzC6+nSx/K/o25sHbkC4Pv7PLXiLkNcW6J0ExxPyzExLv7OA5DHf2ORQ9102ofJvnrxb+YAZdq3jwd5BNPNDh97thu5jA/dqnPLN/rHLPdQ6TYBDFSrOzu4rd1suPkIDCQ/u2zG24w0YpFaq1Wj6fr9Veq2YuuG+U/HIMvdtrTMfL6dQa6UZctYyB7sco7kcYI/tTI1TTNFXTKNE+rbifGB1TQqex/jv16YxoqrSFKr/H+cBI6RKJfvbj+31LojtuXGgjvudFjUUkVWvE1YGWMqWUEFl2rBCZaJ4e7YL0XDWI8/9868bz4/Zy+qc36uuGiz6yvZ5EL2jyWflRqa0n8awedfX0knhUZNjE7fFSEv9T3e0+JMa5Lg48PxKdxb+i6N6DLinycZl6ftTYpiBnBZh4nfPLHciTuB4SGw2yCknIJBZBlkpVb0jN6YUtXGssso7ZSPQ9yNLcCZm4E7LtLO3yhU09Hu+b8E0ls3mEv6s3ZOr9rOosjcanKqmLS5t6PPrSJrxVCW1EtMz3lys5zrzmzvtfzh/0TzQ/nTT6G/2N++Xv85cxw5qt42THvDeiGu7Uk0iAFQf2rx+3C9nnzELG+wf52W5pC8+JMVElOo2osinQU7f3jxqRpqOTJgpjPqbk96fIcvUr7thSL7bzOOiTrQ7kGdKW1tdRioy+5fQbbasfapt4fKpd2H7LT0PbS0CoVJ6NrX4oRY6asUR2Uxh0sVnIjYWqfcdY9UTov+12IK8TOUPl23YToYAlZzveteyJRvazO+pWtu3dGW+XPLTWWJLmE+SOEUpkabK0G715t6+v+eq+9xrT5UQizoDyJb4kMtmKAT+odIkRoQ997E/xbSQ5ltwE1xbU8cIuTmfbqQudEzsO3W8CCQqNJu0lIUccjKwNozMFUS2ZBFtqOIJYc1AYVCpFtS35h+mPNXASCkAjC4t/OS56Y3FkF1KpNj4t1L5IjK4tEcaSze43lH70xOg4vxjd6YIZ1ex1G6KO56K5WaP37JkMOFJVSmVnb8ZLVHMixsiy31TZDQR/IESmi2XjXdBe48f46s57f1ZY81EfxSAIgiAIgiAIgiAIgiAIgiAIgiDI6fwP3IpyhsJvt5sAAAAASUVORK5CYII=",
      company: "Amazon",
      posted: "5 days ago",
      role: "UI/UX Designer",
      tag1: "Part Time",
      tag2: "Senior Level",
      pay: "$120/hr",
      location: "Mumbai, India",
    },
    {
      id: 2,
      brandLogo: "https://cdn.simpleicons.org/google",
      company: "Google",
      posted: "2 days ago",
      role: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$90/hr",
      location: "Bangalore, India",
    },
    {
      id: 3,
      brandLogo: "https://cdn.simpleicons.org/meta",
      company: "Meta",
      posted: "1 week ago",
      role: "React Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$110/hr",
      location: "Hyderabad, India",
    },
    {
      id: 4,
      brandLogo: "https://cdn.simpleicons.org/apple",
      company: "Apple",
      posted: "3 days ago",
      role: "Product Designer",
      tag1: "Part Time",
      tag2: "Senior Level",
      pay: "$150/hr",
      location: "Delhi, India",
    },
    {
      id: 5,
      brandLogo: "https://cdn.simpleicons.org/netflix",
      company: "Netflix",
      posted: "10 days ago",
      role: "UI Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$140/hr",
      location: "Pune, India",
    },
    {
      id: 6,
      brandLogo:
        "https://th.bing.com/th/id/OIP.rspqSe7CRAqnlW2ZPC37KwHaHa?w=173&h=180&c=7&r=0&o=5&pid=1.7",
      company: "Microsoft",
      posted: "4 days ago",
      role: "Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$100/hr",
      location: "Noida, India",
    },
    {
      id: 7,
      brandLogo:
        "data:image/png;base64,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",
      company: "Adobe",
      posted: "6 days ago",
      role: "UX Researcher",
      tag1: "Part Time",
      tag2: "Senior Level",
      pay: "$115/hr",
      location: "Chennai, India",
    },
    {
      id: 8,
      brandLogo: "https://cdn.simpleicons.org/tesla",
      company: "Tesla",
      posted: "2 weeks ago",
      role: "Frontend Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$130/hr",
      location: "Bangalore, India",
    },
    {
      id: 9,
      brandLogo: "https://cdn.simpleicons.org/nvidia",
      company: "NVIDIA",
      posted: "3 days ago",
      role: "UI Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$95/hr",
      location: "Hyderabad, India",
    },
    {
      id: 10,
      brandLogo: "https://cdn.simpleicons.org/uber",
      company: "Uber",
      posted: "1 day ago",
      role: "Product Designer",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$105/hr",
      location: "Mumbai, India",
    },
  ];
  return (
    <div className="parent">
      {jobs.map(function (elem, idx) {
        return (
          <div key={idx}>
            <Card
              company={elem.company}
              posted={elem.posted}
              role={elem.role}
              tag1={elem.tag1}
              brandLogo={elem.brandLogo}
              pay={elem.pay}
              tag2={elem.tag2}
              location={elem.location}
            />
          </div>
        );
      })}
    </div>
  );
};

export default App;
