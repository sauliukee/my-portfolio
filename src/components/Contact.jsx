import {
  Box,
  Button,
  Container,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  Input,
  Textarea,
  useToast,
  VStack,
  useColorModeValue,
} from "@chakra-ui/react";
import { useFormik } from "formik";
import * as Yup from "yup";
import emailjs from "@emailjs/browser";
import { useTranslation } from "react-i18next";

const schema = Yup.object({
  name: Yup.string().min(2, "Too short").required("Required"),
  email: Yup.string().email("Invalid email").required("Required"),
  message: Yup.string().min(10, "Too short").required("Required"),
});

export default function Contact() {
  const toast = useToast();
  const { t } = useTranslation();

  const formik = useFormik({
    initialValues: { name: "", email: "", message: "" },
    validationSchema: schema,
    onSubmit: async (values, { resetForm, setSubmitting }) => {
      try {
        await emailjs.send(
          import.meta.env.VITE_EMAILJS_SERVICE_ID,
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
          {
            from_name: values.name,
            from_email: values.email,
            message: values.message,
          },
          import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        );
        toast({ status: "success", title: t("contact.success") });
        resetForm();
      } catch (e) {
        console.error(e);
        toast({ status: "error", title: t("contact.fail") });
      } finally {
        setSubmitting(false);
      }
    },
  });

  const { errors, touched, handleSubmit, getFieldProps, isSubmitting } = formik;

  // Sekcijos fonas toks pats kaip puslapio dark mode
  const sectionBg = useColorModeValue("brand.100", "#0f0f10");
  const headingColor = useColorModeValue("gray.900", "gray.100");

  // KORTELĖ kaip cards
  const cardBg = useColorModeValue("white", "gray.900");
  const cardBorder = useColorModeValue("blackAlpha.100", "whiteAlpha.200");
  const labelColor = useColorModeValue("gray.700", "gray.200");

  // ĮVESTIES laukai tamsūs dark mode’e
  const inputBg = useColorModeValue("white", "gray.800");
  const inputText = useColorModeValue("gray.800", "gray.100");
  const inputBorder = useColorModeValue("gray.200", "gray.700");
  const placeholderCol = useColorModeValue("gray.500", "gray.400");
  const focusRing = "0 0 0 2px rgba(255,122,173,.35)";

  return (
    <Box as="section" id="contact" py={{ base: 16, md: 24 }} bg={sectionBg}>
      <Container maxW="container.md">
        <Heading mb={8} textAlign="center" color={headingColor}>
          {t("contact.title")}
        </Heading>

        <Box
          as="form"
          onSubmit={handleSubmit}
          bg={cardBg}
          p={{ base: 6, md: 8 }}
          borderRadius="2xl"
          border="1px solid"
          borderColor={cardBorder}
          shadow={useColorModeValue("xl", "md")}
        >
          <VStack spacing={5} align="stretch">
            <FormControl isInvalid={touched.name && !!errors.name}>
              <FormLabel color={labelColor}>{t("contact.name")}</FormLabel>
              <Input
                bg={inputBg}
                color={inputText}
                borderColor={inputBorder}
                _placeholder={{ color: placeholderCol }}
                placeholder="Jane Doe"
                {...getFieldProps("name")}
                _focus={{ borderColor: "brand.400", boxShadow: focusRing }}
              />
              <FormErrorMessage>{errors.name}</FormErrorMessage>
            </FormControl>

            <FormControl isInvalid={touched.email && !!errors.email}>
              <FormLabel color={labelColor}>{t("contact.email")}</FormLabel>
              <Input
                type="email"
                bg={inputBg}
                color={inputText}
                borderColor={inputBorder}
                _placeholder={{ color: placeholderCol }}
                placeholder="jane@domain.com"
                {...getFieldProps("email")}
                _focus={{ borderColor: "brand.400", boxShadow: focusRing }}
              />
              <FormErrorMessage>{errors.email}</FormErrorMessage>
            </FormControl>

            <FormControl isInvalid={touched.message && !!errors.message}>
              <FormLabel color={labelColor}>{t("contact.message")}</FormLabel>
              <Textarea
                rows={6}
                bg={inputBg}
                color={inputText}
                borderColor={inputBorder}
                _placeholder={{ color: placeholderCol }}
                placeholder="Write your message..."
                {...getFieldProps("message")}
                _focus={{ borderColor: "brand.400", boxShadow: focusRing }}
              />
              <FormErrorMessage>{errors.message}</FormErrorMessage>
            </FormControl>

            <Button
              type="submit"
              isLoading={isSubmitting}
              colorScheme="pink"
              size="lg"
              alignSelf="center"
              w={{ base: "100%", md: "50%" }}
              _hover={{ bg: "brand.400", transform: "translateY(-2px)", shadow: "md" }}
              transition="all 0.2s ease"
            >
              {t("contact.send")}
            </Button>
          </VStack>
        </Box>
      </Container>
    </Box>
  );
}
