import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Alert, Avatar, Button, Pagination, Skeleton } from "@mui/material";
import { useQuery } from "@apollo/client/react";
import { useState } from "react";
import { GET_AGENTS } from "@/apollo/user/query";
import { imageUrl } from "@/libs/data";

export default function Agents({ preview = false }: { preview?: boolean }) {
  const [page, setPage] = useState(1);
  const limit = preview ? 3 : 12;
  const { loading, error, data, refetch } = useQuery(GET_AGENTS, {
    variables: { page, limit },
    ssr: false,
    fetchPolicy: "network-only",
  });
  if (error)
    return (
      <Alert
        severity="error"
        action={
          <Button onClick={() => void refetch().catch(() => {})}>Retry</Button>
        }
      >
        Couldn’t load agents.
      </Alert>
    );
  if (loading || !data) return <Skeleton height={90} />;
  const { list, metaCounter } = data.getAgents;
  const total = metaCounter?.[0]?.total ?? 0;
  if (!list.length) return <p>No active agents available.</p>;
  return (
    <>
      <div className="grid">
        {list.map((agent) => (
          <Link
            key={agent.id}
            className="panel"
            href={"/property?memberId=" + agent.id}
          >
            <Avatar
              src={imageUrl(agent.memberImage)}
              sx={{ width: 62, height: 62 }}
            >
              {agent.memberNick[0]}
            </Avatar>
            <div>
              <h3>{agent.memberFullName || agent.memberNick}</h3>View listings
            </div>
            <ArrowRight />
          </Link>
        ))}
      </div>
      {!preview && total > limit && (
        <Pagination
          sx={{ mt: 4 }}
          count={Math.ceil(total / limit)}
          page={page}
          onChange={(_, next) => setPage(next)}
        />
      )}
    </>
  );
}
