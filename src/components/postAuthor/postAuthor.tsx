import { Image, Text, View } from "react-native";
import { styles } from "./postAuthor.style";

type PostAuthorProps = {
  name: string;
  avatarUri?: string;
};

const DEFAULT_AVATAR_URI = "https://i.pravatar.cc/100?img=12";

export const PostAuthor = ({ name, avatarUri }: PostAuthorProps) => {
  return (
    <View style={styles.container}>
      <Image source={{ uri: avatarUri ?? DEFAULT_AVATAR_URI }} style={styles.avatar} />
      <Text style={styles.name} numberOfLines={1}>
        {name}
      </Text>
    </View>
  );
};
