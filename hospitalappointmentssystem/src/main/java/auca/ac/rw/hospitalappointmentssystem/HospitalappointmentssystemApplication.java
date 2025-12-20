package auca.ac.rw.hospitalappointmentssystem;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.core.env.Environment;
import javax.sql.DataSource;

@SpringBootApplication
public class HospitalappointmentssystemApplication {

	public static void main(String[] args) {
		SpringApplication.run(HospitalappointmentssystemApplication.class, args);
	}

	private static final Logger log = LoggerFactory.getLogger(HospitalappointmentssystemApplication.class);

	@Bean
	public ApplicationRunner logDataSourceInfo(Environment env, DataSource ds) {
		return args -> {
			String[] profiles = env.getActiveProfiles();
			log.info("Active profiles: {}", (profiles.length == 0 ? "[none]" : String.join(",", profiles)));
			String url = env.getProperty("spring.datasource.url");
			log.info("spring.datasource.url (from Environment): {}", url);
			try {
				log.info("DataSource class: {}", ds.getClass().getName());
			} catch (Exception e) {
				log.warn("Could not inspect DataSource instance: {}", e.getMessage());
			}
		};
	}

}
